import { Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { CorrectiveActionRequestDTO } from './dto/correctiveActionRequestDTO.model';
import { CorrectiveActionResponseDTO } from './dto/correctiveActionResponseDTO.model';

export interface IAngularDataService {
    getCaRecord(params: CorrectiveActionRequestDTO, hideLoadPanel?: boolean): Observable<HttpResponse<CorrectiveActionResponseDTO>>;
}