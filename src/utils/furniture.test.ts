import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE_PRODUCTS, BUSINESS_INFO } from '../data/business';
import {
  buildWhatsAppUrl,
  buildProductEnquiryMessage,
  buildServiceEnquiryMessage,
  filterCatalogue,
  formatTelHref,
  getCategoryCounts,
} from './furniture';

test('buildWhatsAppUrl creates properly encoded wa.me URL with verified digits', () => {
  const url = buildWhatsAppUrl(BUSINESS_INFO.phoneDigits, 'Hello Taj Furniture!');
  assert.equal(url, 'https://wa.me/919764423332?text=Hello%20Taj%20Furniture!');
});

test('buildWhatsAppUrl handles empty message cleanly', () => {
  const url = buildWhatsAppUrl('+91 97644 23332', '   ');
  assert.equal(url, 'https://wa.me/919764423332');
});

test('buildProductEnquiryMessage includes product name and category without inventing prices', () => {
  const msg = buildProductEnquiryMessage(
    'Atelier 6-Seater Solid Dining Ensemble',
    'Dining & Tables',
    'Solid Teak Slab'
  );
  assert.match(msg, /Atelier 6-Seater Solid Dining Ensemble/);
  assert.match(msg, /Dining & Tables/);
  assert.match(msg, /Solid Teak Slab/);
  assert.doesNotMatch(msg, /₹|\$|price/i);
});

test('buildServiceEnquiryMessage mentions service title', () => {
  const msg = buildServiceEnquiryMessage('Kitchen Cabinetry & Restoration');
  assert.match(msg, /Kitchen Cabinetry & Restoration/);
});

test('formatTelHref strips spaces for valid tel link', () => {
  assert.equal(formatTelHref('+91 97644 23332'), 'tel:+919764423332');
});

test('filterCatalogue filters accurately by category and search query', () => {
  const all = filterCatalogue(CATALOGUE_PRODUCTS, 'All', '');
  assert.equal(all.length, CATALOGUE_PRODUCTS.length);

  const bedroom = filterCatalogue(CATALOGUE_PRODUCTS, 'Bedroom & Wardrobes', '');
  assert.equal(bedroom.length, 2);
  assert.ok(bedroom.every((item) => item.category === 'Bedroom & Wardrobes'));

  const teakKitchen = filterCatalogue(CATALOGUE_PRODUCTS, 'Kitchen & Storage', 'modular');
  assert.equal(teakKitchen.length, 1);
  assert.equal(teakKitchen[0].id, 'coastal-fluted-kitchen');

  const noMatch = filterCatalogue(CATALOGUE_PRODUCTS, 'All', 'nonexistent-item-xyz');
  assert.equal(noMatch.length, 0);
});

test('getCategoryCounts totals match total product count', () => {
  const counts = getCategoryCounts(CATALOGUE_PRODUCTS);
  const sum =
    counts['Living & Seating'] +
    counts['Bedroom & Wardrobes'] +
    counts['Dining & Tables'] +
    counts['Kitchen & Storage'];
  assert.equal(sum, counts.All);
});
