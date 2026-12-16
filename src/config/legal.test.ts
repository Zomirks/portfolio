import { legal } from './legal';

function emptyFields(value: unknown, path = 'legal'): string[] {
    if (typeof value === 'string') return value.trim() === '' ? [path] : [];
    if (value && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) =>
            emptyFields(child, `${path}.${key}`)
        );
    }
    return [];
}

describe('legal', () => {
    it('should have every legal notice field filled in', () => {
        expect(emptyFields(legal)).toEqual([]);
    });

    it('should have a valid ISO update date', () => {
        expect(legal.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(new Date(legal.updatedAt).getTime())).toBe(false);
    });
});
