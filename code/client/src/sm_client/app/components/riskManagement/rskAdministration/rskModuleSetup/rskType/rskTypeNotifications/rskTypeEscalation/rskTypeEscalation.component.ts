import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, signal, viewChild, effect } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { RskTypeEscalationService } from './rskTypeEscalation.svc';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-type-notifications-escalation',
	templateUrl: './rskTypeEscalation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        NotificationTemplateFindFormComponent
    ],
})
export class RskTypeEscalationComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    readonly templateFindFormDataField = signal<string>('');
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    private readonly notificationTemplateFindFormComponent = viewChild(NotificationTemplateFindFormComponent);

    constructor(readonly rskTypeEscalationService: RskTypeEscalationService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeEscalation", domain, rskTypeService, tipSharedService, router);

        effect(() => {
            const component = this.notificationTemplateFindFormComponent();
            if (component) {
                this.notificationTemplateFindForm.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openNotificationTemplateFindForm(dataField: string): void {
        this.templateFindFormDataField.set(dataField);
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            const currentRecord = this.domain.getCurrentSelectedRecord();
            const updatedRecord = {...currentRecord, [this.templateFindFormDataField()]: template.description};
            this.domain.setCurrentSelectedRecord(updatedRecord);
            this.dataModified();
        }
    }
}
