import { Component } from '@angular/core';

import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { WorkProcessComponent } from './components/work-process/work-process.component';
import { ContactComponent } from './components/contact/contact.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SiteHeaderComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    WorkProcessComponent,
    ContactComponent,
    SiteFooterComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {}