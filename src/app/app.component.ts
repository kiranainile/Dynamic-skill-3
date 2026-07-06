import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  skillsForm!: FormGroup;

  constructor(private FormBuilder: FormBuilder) {}

  ngOnInit(): void {

    this.skillsForm = this.FormBuilder.group({
      skills: this.FormBuilder.array(
        [this.createSkill()],
        [this.minArrayLength(2)]
      )
    });

  }

  createSkill(): FormGroup {
    return this.FormBuilder.group({
      skillName: [null, [Validators.required, Validators.minLength(3)]],
      proficiency: [null, Validators.required],
      yearsExp: [null, [Validators.required, Validators.min(0), Validators.max(40)]],
    });
  }

  get skills(): FormArray {
    return this.skillsForm.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(this.createSkill());
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  minArrayLength(min: number) {

    return (control: AbstractControl): ValidationErrors | null => {

      const formArray = control as FormArray;

      return formArray.length >= min
        ? null
        : { minArrayLength: true };

    };
  }

  onSubmit() {

    if (this.skillsForm.valid) {
      console.log(this.skillsForm.value);
    }

  }
}