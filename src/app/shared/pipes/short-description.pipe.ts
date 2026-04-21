import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';

    if (value.length > 105) {
      return value.slice(0, 105) + '...';
    } else return value;
  }
}
