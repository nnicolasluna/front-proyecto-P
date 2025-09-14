import { Type } from '@angular/core';
import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		redirectTo: 'login',
		pathMatch: 'full',
	},
	{
		path: 'login',
		loadComponent: (): Promise<Type<unknown>> => import('./pages/login/login').then((m) => m.Login),
	}
]