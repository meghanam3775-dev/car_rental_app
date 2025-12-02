import { Routes } from '@angular/router';
import { Login } from '../pages/login/login';
import { Layout } from '../pages/layout/layout';
import { Dashboard } from '../pages/dashboard/dashboard';
import { Booking } from '../pages/booking/booking';
import { Customer } from '../pages/customer/customer';
import { Vehicle } from '../pages/vehicle/vehicle';
import { InlineTemplateCRUD } from '../pages/inlineTemplate/inline-template-crud/inline-template-crud';
import { ViewContentChildren } from '../pages/inlineTemplate/view-content-children/view-content-children';
import { ViewEncapsulationComp } from '../pages/inlineTemplate/view-encapsulation/view-encapsulation-comp';
import { ChangeDetection } from '../pages/inlineTemplate/change-detection/change-detection';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
   },
   {
       path: 'login',
       component: Login
   },
   {
    path:'',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        component:Dashboard
      },
      {
        path: 'booking',
        component:Booking
      },
      {
        path: 'customer',
        component:Customer
      },
      {
        path: 'vehicle',
        component:Vehicle
      },
      {
        path: 'inline-template-CRUD',
        component:InlineTemplateCRUD
      },
      {
        path: 'view-child',
        component:ViewContentChildren
      },
      {
        path: 'view-encapsulation',
        component:ViewEncapsulationComp
      },
      {
        path: 'change-detection',
        component:ChangeDetection
      }
    ]
   }
];
