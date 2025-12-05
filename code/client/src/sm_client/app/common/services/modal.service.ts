import { Injectable } from '@angular/core';
import { showModal } from '../../utils/htmlComponentUtils';

@Injectable({
  providedIn: 'root'
})
export class ModalService {

  showSessionExpiredModal(): void {
    showModal('#session-expired-modal');
  }

  showLogoutModal(): void {
    showModal('#logout-modal');
  }

  showNewUserModal(): void {
    showModal('#new-user-modal');
  }

  showModal(selector: string): void {
    showModal(selector);
  }
}