import { Component } from '@angular/core';
import { Person } from '../../shared/interfaces/person';
import { Step3PersonTable } from '../step3-person-table/step3-person-table';

@Component({
  imports: [Step3PersonTable],
  selector: 'app-step4-for-directive',
  styleUrl: './step4-for-directive.css',
  templateUrl: './step4-for-directive.html',
})

export class Step4ForDirective {
  persons: Person[] = [
    { "firstname": "Cherrita", "lastname": "Stratiff", "email": "cstratiff0@diigo.com" },
    { "firstname": "Julietta", "lastname": "Abby", "email": "jabby1@slashdot.org" },
    { "firstname": "Vincenz", "lastname": "Mielnik", "email": "vmielnik2@tmall.com" },
    { "firstname": "Shanie", "lastname": "Ivanshintsev", "email": "sivanshintsev3@oracle.com" },
    { "firstname": "Petra", "lastname": "Jertz", "email": "pjertz4@w3.org" },
    { "firstname": "Joby", "lastname": "Tewkesbury.", "email": "jtewkesbury5@timesonline.co.uk" },
    { "firstname": "Betty", "lastname": "Giovannini", "email": "bgiovannini6@webs.com" },
    { "firstname": "Peterus", "lastname": "Preon", "email": "ppreon7@msu.edu" },
    { "firstname": "Netty", "lastname": "Lube", "email": "nlube8@princeton.edu" },
    { "firstname": "Currie", "lastname": "Towsie", "email": "ctowsie9@mac.com" },
    { "firstname": "Ly", "lastname": "Mathivet", "email": "lmathiveta@infoseek.co.jp" },
    { "firstname": "Selia", "lastname": "Poyner", "email": "spoynerb@ameblo.jp" },
    { "firstname": "Ewell", "lastname": "Skellen", "email": "eskellenc@zdnet.com" },
    { "firstname": "Benni", "lastname": "Pollicote", "email": "bpollicoted@phoca.cz" },
    { "firstname": "Linn", "lastname": "Heningam", "email": "lheningame@shop-pro.jp" },
    { "firstname": "Merl", "lastname": "Moorhead", "email": "mmoorheadf@mit.edu" },
    { "firstname": "Jacky", "lastname": "Llorente", "email": "jllorenteg@technorati.com" },
    { "firstname": "Allsun", "lastname": "Webermann", "email": "awebermannh@google.co.uk" },
    { "firstname": "Catlaina", "lastname": "Myrkus", "email": "cmyrkusi@bandcamp.com" },
    { "firstname": "Ty", "lastname": "Tremayne", "email": "ttremaynej@mapy.cz" }
  ]
}
