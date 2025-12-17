import { Component, Input, forwardRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormControl, ReactiveFormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";


@Component({
  selector: 'app-input',
  standalone: true,
  template: `
    <div class="flex items-center gap-6 p-2">
        <label class="w-24 font-medium text-right text-gray-700 whitespace-nowrap">{{label}}</label>
        <input class=" m-3 py-2 border p-6 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            [type]="type" 
            [value]="value"
            (input)="onInput($event)"
            (blur)="onTouched()" />
    </div>
    <small *ngIf="control?.invalid && (control?.dirty || control?.touched)" class="block mt-1 text-red-500 text-sm">
        <div *ngIf="control?.errors?.['required']">{{label}} is required</div>
        <div *ngIf="control?.errors?.['minlength']">{{label}} must be at least {{control?.errors?.['minlength'].requiredLength}} characters</div>
        <div *ngIf="control?.errors?.['mismatch']">Passwords do not match</div>
    </small>`
  ,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ],
  imports: [CommonModule, ReactiveFormsModule]
})
export class InputComponent implements ControlValueAccessor {
 @Input() label: string = "";
    @Input() type: string = "text";
    @Input() control?: FormControl;
    @Input() error = "ข้อมูลไม่ถูกต้อง";
  value = '';


  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value = value;
    this.onChange(value);
  }
}
