import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  username = '';
  password = '';
  errorMessage = '';
  constructor(private auth: AuthService, private router: Router) { }
  onLogin() {
    this.auth.login(this.username, this.password)
      .then(() => {
        this.router.navigateByUrl('/dashboard');
      })
      .catch(() => {
        alert('Usuário ou senha inválidos.');
      });

  }
}
