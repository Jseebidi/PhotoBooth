/**
 * Dependency-free photostrip templates and canvas renderer.
 *
 *   const template = getTemplate('classic-white')!;
 *   await loadTemplateFonts(template);
 *   renderToCanvas(canvas, template, photos, {
 *     text: { title: caption, date: dateLabel }, // omit to leave the footer blank
 *     filter: 'suggested',
 *   });
 *
 *   // Same style, another layout:
 *   renderToCanvas(canvas, withLayout(template, '2x4'), photos);
 */
export * from './types';
export * from './layouts';
export * from './decorations';
export * from './templates';
export * from './renderer';
