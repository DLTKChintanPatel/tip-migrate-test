import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'startFrom'
})
export class StartFromPipe implements PipeTransform {
  transform(input: any[], start: number): any[] {
    const startIndex = +start;
    if (typeof input !== 'undefined' && Array.isArray(input)) {
      return input.slice(startIndex);
    }
    return input || [];
  }
}