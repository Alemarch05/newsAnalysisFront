import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { RegisterService } from '../../../services/register.service';
import { Register } from '../../../interfaces/register';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
registros : Register[] = [];
noticiasPositivas : Register[] = [];
noticiasNegativas : Register[] = [];
noticiasNeutras : Register[] = [];
constructor(private resgisterService : RegisterService ) { }

  ngOnInit(): void {
    this.getRegisters();

  }

  getRegisters(): void {
    this.resgisterService.getRegisters().subscribe((data: Register[]) => {
      this.registros = data;
      this.noticiasPositivas = data.filter(dat => dat.sentimiento === 'Positivo');
      this.noticiasNegativas = this.registros.filter(reg => reg.sentimiento === 'Negativo');
      this.noticiasNeutras = this.registros.filter(reg => reg.sentimiento === 'Neutro');
    });
  }

}
