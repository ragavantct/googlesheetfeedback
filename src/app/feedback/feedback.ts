import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './feedback.html',
  styleUrls: ['./feedback.css']
})
export class FeedbackComponent {

  formData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {

    const url = 'https://script.google.com/macros/s/AKfycbyXIs7T8BnUiL9YgKPpPc9JKdM92Kw2Wkcsm59Ftgw-20rbMHb6eIJArcqGzLYIKOI/exec'; // 👈 replace this

    fetch(url, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(this.formData)
    })
    .then(() => {
      alert('Feedback submitted! ');

      // reset form
      this.formData = {
        name: '',
        email: '',
        message: ''
      };
    })
    .catch((error) => {
      console.error('Error:', error);
      alert('Something went wrong ');
    });

  }
}