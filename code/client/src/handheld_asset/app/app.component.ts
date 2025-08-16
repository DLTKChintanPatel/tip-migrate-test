import { Component, OnInit, OnDestroy } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { RestService } from './common/dataservice/restService.service';

@Component({
  selector: 'handheld-asset-app',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
    standalone: false
})
export class AppComponent implements OnInit, OnDestroy {

  constructor(
    private uiRouter: UIRouter,
    private restService: RestService
  ) {
    this.configureRestService();
  }

  ngOnInit(): void {
    this.setupStateChangeHandlers();
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  private configureRestService(): void {
    this.restService.setBaseUrl('http://localhost:8080');
    this.restService.setApiPath('/TipQAWeb/');
  }

  private setupStateChangeHandlers(): void {
    this.uiRouter.transitionService.onError({}, (transition) => {
      const error = transition.error();
      if (error?.message === "NoPostMessageData") {
        console.info("Post Message not loaded yet. moving to a waiting state.");
        this.uiRouter.stateService.go('waiting');
      } else {
        this.uiRouter.stateService.go('error', { data: error });
      }
    });

    this.uiRouter.transitionService.onSuccess({}, (transition) => {
      // Store previous state if needed
      const fromState = transition.from();
      if (fromState) {
        (this.uiRouter.stateService as any).previousState = fromState;
      }
    });
  }
}