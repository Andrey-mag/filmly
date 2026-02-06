import {
  AfterViewInit,
  Component,
  ContentChild,
  ElementRef,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button implements AfterViewInit {
  isDisabled = input(false);
  btnClick = output<Event>();

  @ContentChild('buttonContent') btnRef: ElementRef | undefined;

  onClickEvent(event: Event) {
    this.btnClick.emit(event);
  }

  ngAfterViewInit(): void {
    console.log(this.btnRef, 'btnref');
  }
}
