import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-usuario-detalhe',
  templateUrl: './usuario-detalhe.page.html',
  styleUrls: ['./usuario-detalhe.page.scss'],
  standalone: false,
})
export class UsuarioDetalhePage implements OnInit {

  user: any = {};

  constructor(
    private route: ActivatedRoute,
    private usersService: UsersService,
    private router: Router
  ) { }

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.user = await this.usersService.getById(id);
  }

  async salvar() {
    await this.usersService.updateUser(this.user);
    alert('Dados salvos com sucesso!');
    this.router.navigate(['/usuarios']);
  }


}
