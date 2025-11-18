import { Component, OnInit } from '@angular/core';
import { UsersService } from 'src/app/services/users.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.page.html',
  styleUrls: ['./usuarios.page.scss'],
  standalone: false,
})
export class UsuariosPage implements OnInit {

  usuarios: any[] = [];

  constructor(
    private usersService: UsersService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.usuarios = await this.usersService.getAll();
  }

  formatDate(date: string) {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR');
  }

  enderecoCompleto(u: any) {
    if (!u.address) return '';
    return `${u.address.address}, ${u.address.city} - ${u.address.state}`;
  }

  abrirDetalhe(id: number) {
    this.router.navigate(['/usuario-detalhe', id]);
  }

  

}
