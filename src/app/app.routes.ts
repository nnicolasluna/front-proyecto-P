import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: (): Promise<Routes> => import('./modules/auth/auth.routes').then((m) => m.routes),
    },
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'auth/login',
    }
]
