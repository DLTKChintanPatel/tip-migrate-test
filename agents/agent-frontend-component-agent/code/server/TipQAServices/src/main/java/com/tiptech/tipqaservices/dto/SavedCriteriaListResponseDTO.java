// LINT_TAG DC82F60768F5CF90DB805E54FEFA31265E75DA5E40FF45308C91FDF43F7ED618
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.PassFailCodesDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SavedCriteriaListResponseDTO extends BaseDTO{
    
    private List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO;
    private List<PassFailCodesDTO> passFailCodesListDTO;
    private List<GOperationStatusDTO> gOperationStatusList;
    private List<String> employeeSkills;
    private AmRecordAndDescriptionDTO auditRecord;
    private AmTypeDTO auditSettings;
    private CaPwadmin caPwadmin;
    private AmType amType;
    private List<Correct> caRecordsList;
    
    public List<CriteriaDetailsResponseDTO> getCriteriaDetailsResponseListDTO() {
        return criteriaDetailsResponseListDTO;
    }

    public void setCriteriaDetailsResponseListDTO(List<CriteriaDetailsResponseDTO> criteriaDetailsResponseListDTO) {
        this.criteriaDetailsResponseListDTO = criteriaDetailsResponseListDTO;
    }

    public List<PassFailCodesDTO> getPassFailCodesListDTO() {
        return passFailCodesListDTO;
    }

    public void setPassFailCodesListDTO(List<PassFailCodesDTO> passFailCodesListDTO) {
        this.passFailCodesListDTO = passFailCodesListDTO;
    }

    public List<GOperationStatusDTO> getgOperationStatusList() {
        return gOperationStatusList;
    }

    public void setgOperationStatusList(List<GOperationStatusDTO> gOperationStatusList) {
        this.gOperationStatusList = gOperationStatusList;
    }

    public List<String> getEmployeeSkills() {
        return employeeSkills;
    }

    public void setEmployeeSkills(List<String> employeeSkills) {
        this.employeeSkills = employeeSkills;
    }

    public AmRecordAndDescriptionDTO getAuditRecord() {
        return auditRecord;
    }

    public void setAuditRecord(AmRecordAndDescriptionDTO auditRecord) {
        this.auditRecord = auditRecord;
    }
      
    public AmTypeDTO getAuditSettings() {
        return auditSettings;
    }
    public void setAuditSettings(AmTypeDTO auditSettings) {
        this.auditSettings = auditSettings;
    }

    public CaPwadmin getCaPwadmin() {
        return caPwadmin;
    }

    public void setCaPwadmin(CaPwadmin caPwadmin) {
        this.caPwadmin = caPwadmin;
    }

    public AmType getAmType() {
        return amType;
    }

    public void setAmType(AmType amType) {
        this.amType = amType;
    }

    public List<Correct> getCaRecordsList() {
        return caRecordsList;
    }

    public void setCaRecordsList(List<Correct> caRecordsList) {
        this.caRecordsList = caRecordsList;
    }

    @Override
    public String toString() {
        return "SavedCriteriaListResponseDTO{" + "criteriaDetailsResponseListDTO=" + criteriaDetailsResponseListDTO + ", passFailCodesListDTO=" + passFailCodesListDTO + ", gOperationStatusList=" + gOperationStatusList + ", employeeSkills=" + employeeSkills + ", auditRecord=" + auditRecord + ", auditSettings=" + auditSettings + ", caPwadmin=" + caPwadmin + ", amType=" + amType + ", caRecordsList=" + caRecordsList + '}';
    }
    
    
    
}
