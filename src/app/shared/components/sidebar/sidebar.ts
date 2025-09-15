import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  imports: [MatIconModule, CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  menuItems = [
    { link: 'home', icon: 'home', text: 'Home' },
    { link: 'home/profile', icon: 'person', text: 'Perfil' },
    { link: '#', icon: 'group', text: 'Usuarios' },
    { link: '#', icon: 'article', text: 'Reportes' },
    { link: '#', icon: 'logout', text: 'Cerrar sesión' },
  ];
}
