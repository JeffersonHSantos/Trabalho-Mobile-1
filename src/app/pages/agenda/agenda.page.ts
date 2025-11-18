import { Component, OnInit } from '@angular/core';
import { AgendaService, Status } from 'src/app/services/agenda.service';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.page.html',
  styleUrls: ['./agenda.page.scss'],
  standalone: false,
})
export class AgendaPage implements OnInit {

  usuarios: any[] = [];
  agendamentos: any[] = [];

  novo = {
    pacienteId: null as number | null,
    datetime: '',
    endereco: '',
    observacao: '',
    status: 'agendado' as Status
  };

  constructor(
    private agendaService: AgendaService,
    private usersService: UsersService
  ) {}

  async ngOnInit() {
    this.usuarios = await this.usersService.getAll();
    this.agendamentos = await this.agendaService.getAll();
  }

  async criar() {
    if (!this.novo.pacienteId || !this.novo.datetime) {
      alert('Selecione um paciente e uma data.');
      return;
    }

    await this.agendaService.create({ ...this.novo });
    this.agendamentos = await this.agendaService.getAll();

    this.novo = {
      pacienteId: null,
      datetime: '',
      endereco: '',
      observacao: '',
      status: 'agendado'
    };

    alert('Agendamento criado com sucesso!');
  }

  nomePaciente(id: number): string {
    const u = this.usuarios.find(x => x.id === id);
    return u ? `${u.firstName} ${u.lastName}` : 'Desconhecido';
  }

  async mudarStatus(id: number, status: Status) {
    await this.agendaService.changeStatus(id, status);
    this.agendamentos = await this.agendaService.getAll();
  }
}
