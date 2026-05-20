/// <reference types="jest" />
import { merge, sortASC, sortDESC } from './main';

describe('Sorting and Merging Algorithms', () => {

    describe('merge function', () => {
        // เคสที่ 1: ข้อมูลชุดทดสอบจากโจทย์ของคุณ
        it('should merge and sort three collections correctly', () => {
            const col1 = [1, 2, 3, 4, 5];
            const col2 = [2, 5, 4];
            const col3 = [6, 5, 4, 1];

            const result = merge(col1, col2, col3);

            expect(result).toEqual([1, 1, 2, 2, 3, 4, 4, 4, 5, 5, 5, 6]);
        });

        // เคสที่ 2: กรณีที่ทุก Array ว่างเปล่า
        it('should return empty array if all collections are empty', () => {
            const result = merge([], [], []);
            expect(result).toEqual([]);
        });

        // เคสที่ 3: กรณีที่มีเลขติดลบและเลขซ้ำ
        it('should handle negative numbers and zeroes', () => {
            const result = merge([-1, -5], [0], [2, -2]);
            expect(result).toEqual([-5, -2, -1, 0, 2]);
        });
    });

    // ทดสอบฟังก์ชันย่อยแบบแยกเดี่ยว (Isolation)
    describe('sortASC function', () => {
        it('should sort an array in ascending order', () => {
            const arr = [5, 3, 8, 1, 2];
            const result = sortASC(arr);
            expect(result).toEqual([1, 2, 3, 5, 8]);
        });
    });

    describe('sortDESC function', () => {
        it('should sort an array in descending order', () => {
            const arr = [5, 3, 8, 1, 2];
            const result = sortDESC(arr);
            expect(result).toEqual([8, 5, 3, 2, 1]);
        });
    });

});