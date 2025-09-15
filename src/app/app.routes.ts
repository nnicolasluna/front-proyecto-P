import { Routes } from '@angular/router';
import { Layout } from './shared/components/layout/layout';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: (): Promise<Routes> => import('./modules/auth/auth.routes').then((m) => m.routes),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'auth/login',
  },
  {
    path: 'home',
    component: Layout,
    children: [

			{
				path: 'profile',
				loadChildren: (): Promise<Routes> => import('./modules/profile/profile.routes').then((m) => m.routes),
			},

         /*    {
				path: 'home',
				loadChildren: (): Promise<Routes> => import('./modules/home/home.routes').then((m) => m.routes),
			}, */
    ],
  },
];
