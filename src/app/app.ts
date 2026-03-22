import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProtheusLibCoreModule } from '@totvs/protheus-lib-core';
import { ProAppConfigService } from '@totvs/protheus-lib-core';
import { Router,RouterOutlet } from '@angular/router';


import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    PoToolbarModule,
    PoMenuModule,
    PoPageModule,
    ProtheusLibCoreModule,
    RouterOutlet
  ],
  providers: [
    ProAppConfigService 
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {

  constructor(private proAppConfigService: ProAppConfigService, private router: Router) {
    if(!this.proAppConfigService.insideProtheus()){
      this.proAppConfigService.loadAppConfig();
      sessionStorage.setItem("insideProtheus", "0");
      sessionStorage.setItem("ERPTOKEN",'{"access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InBKd3RQdWJsaWNLZXlGb3IyNTYifQ.eyJpc3MiOiJUT1RWUy1BRFZQTC1GV0pXVCIsInN1YiI6IkFkbWluaXN0cmFkb3IiLCJpYXQiOjE3NzMzNDE1NjUsInVzZXJpZCI6IjAwMDAwMCIsImV4cCI6MTc3MzM0NTE2NSwiZW52SWQiOiJQUk9USEVVUyJ9.oqnDVkShhRV6myG5DyjWephFRSUkDhqBKvcwMZNPzzi1pM7VQzaeMngto5b_nRm9Qa8_B9Hx1hps2JrrcZUstJCTK1-60kgmeWjTtgf0P7br8D-IbmjIj5c0zHHl9fQSdAzlxVigUjZ2TyRgkxWuDfJRWboVIPewk5NL7VKisXOc9K3XKnYolvxEKrmpOhig-xd5Sf71b_6kI9H4CQrh2HlfcFPuzBO6t8As38qv2jG9wXTJDdBKLiWacf8PBpsYXiBWN3c_wlo7MgziDWG8C-HVD_DhQSwl4hQE7aU3_U6tAOoVA02IBKQPzU5CU5JjlQinhNZeMqIMufqJPaw09A","refresh_token": "ebbLaPUOTDSHxu5oz3lBzUEB.ZbX6L9kjKD2qj9cj2H8uhn4o84gSk17_1bnm6odXXh0f9CjnAUJZwoBqm4_S0z-YYHOXHlnbIyhCDi33lMReQObgv019nAGmTeC3cpEaQP41UiwYmiKNH9W-fw24qXi7F18F8co866c5KkwOmQVbeX1CF22eVCWT8EmjRvOF2wp5cIpSyuuuaOnkkNT_3tCziR7KVAET4yHuZ_0qFfw8yzDA.CFALEEl3SvNc7JAphYBIl-CdmFASp9kVtuZb0a3q_j4JAfbH3OGqYyVX5gnMhEHqAHrsJhpgX8gZHDdqIYVujDTyKeFs_b_bAOO-UtvQiJhhOKin6XlOs52oN-7xEBAyR8-MIRURbDI7jYAEP9I8dqqc-jVSJmKwVU7lgtRaKkAUqM2WLZYQOl9zVlGaqUmrhOmRytjXWQl19613dtbP5Fwn1Pjywn_3U8bbqGUZXMpUWgwZlyPmqQQNEh93ABsUdee9G3AE1aU5PHyFmKmtFExAR9TzReW0qjyGEnH3p9zS8Edi8wLulbD3YfsNEAN6oLmEGRf0WhAEfyE4cU51zQ","scope": "default","token_type": "Bearer","expires_in": 3600, "hasMFA": false}');
    }

  }

  readonly menus: Array<PoMenuItem> = [
    { label: 'Visualizar', action: this.viewClick.bind(this), icon: 'an an-clipboard', shortLabel: 'Visualizar'},
    { label: 'Ajuda', action: this.aboutClick.bind(this), icon: 'an an-question', shortLabel: 'Ajuda'},
    { label: 'Sair', action: this.CloseApp.bind(this), icon: 'an an-sign-out', shortLabel: 'Sair'},
    
  ];

   private viewClick() {
    this.router.navigate(['/', 'view']);
  }

  private aboutClick() {
    this.router.navigate(['/', 'about']);
  }

  private CloseApp() {
    if (this.proAppConfigService.insideProtheus()) {
      this.proAppConfigService.callAppClose();
    }else{
      alert("Clique não veio do Protheus");
    }
  }
}
