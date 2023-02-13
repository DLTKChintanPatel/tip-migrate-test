import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToComplaint } from '../domain/chTypeToComplaint.model';
export interface ChTypeToComplaintDeleteRequestDTO extends BaseRequestDTO {
    chTypeToComplaint?: ChTypeToComplaint;
}