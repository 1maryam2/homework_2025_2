'use strict';

/**
 * Функция, которая сортирует массив строк по длине. Если длина строк одинаковая, то функция сортирует строки по алфавиту. 
 * @param {string[]} array - массив строк для сортировки
 * 
 * @example
 * // returns ["tree", "tea", "garden", "orange", "sun"]
 * sortByLength(["sun", "tea", "tree", "garden", "orange"]);
 * 
 * @throws {TypeError} - был передан не массив строк
 * 
 * @returns {string[]} - отсортированный массив
 */
const sortByLength = (array) => {
    if (!Array.isArray(array)) {
        throw new TypeError('Должен поступить массив строк');
    }
    return [...array].sort((a, b) =>
        a.length - b.length || a.localeCompare(b)
    );
}