import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ComponentReloadService {
  private reloadTargets = new Set<string>();

  addReloadTarget(componentPath: string): void {
    this.reloadTargets.add(componentPath);
    console.log('ComponentReloadService: Added reload target:', componentPath, 'Current targets:', Array.from(this.reloadTargets));
  }

  hasReloadTarget(componentPath: string): boolean {
    return this.reloadTargets.has(componentPath);
  }

  removeReloadTarget(componentPath: string): void {
    const removed = this.reloadTargets.delete(componentPath);
    console.log('ComponentReloadService: Removed reload target:', componentPath, 'Success:', removed, 'Remaining targets:', Array.from(this.reloadTargets));
  }

  clearAllTargets(): void {
    this.reloadTargets.clear();
    console.log('ComponentReloadService: Cleared all reload targets');
  }

  getActiveTargets(): string[] {
    return Array.from(this.reloadTargets);
  }
}