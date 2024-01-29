// LINT_TAG 4B616C69E8D1708D26486C398451E8D3C84EB32F73E9DE5785837DAC92B6DF38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mwi
 */
public class DbUtilitiesDbInfoDTO extends BaseDTO{
    List<DbUtilitiesTablesDTO> dbTableInfo;
    List<DbUtilitiesFieldsDTO> dbFieldInfo;
    List<DbUtilitiesTriggersDTO> dbTriggerInfo;
    List<DbUtilitiesSequencesDTO> dbSequenceInfo;
    List<DbUtilitiesIdentitiesDTO> dbIdentityInfo;
    List<DbUtilitiesIndexesDTO> dbIndexInfo;
    List<DbUtilitiesViewsDTO> dbViewInfo;
    List<DbUtilitiesConstraintsDTO> dbConstraintInfo;
    

    public List<DbUtilitiesTablesDTO> getDbTableInfo() {
        return dbTableInfo;
    }

    public void setDbTableInfo(List<DbUtilitiesTablesDTO> dbTableInfo) {
        this.dbTableInfo = dbTableInfo;
    }

    public List<DbUtilitiesFieldsDTO> getDbFieldInfo() {
        return dbFieldInfo;
    }

    public void setDbFieldInfo(List<DbUtilitiesFieldsDTO> dbFieldInfo) {
        this.dbFieldInfo = dbFieldInfo;
    }    

    public List<DbUtilitiesTriggersDTO> getDbTriggerInfo() {
        return dbTriggerInfo;
    }

    public void setDbTriggerInfo(List<DbUtilitiesTriggersDTO> dbTriggerInfo) {
        this.dbTriggerInfo = dbTriggerInfo;
    }

    public List<DbUtilitiesSequencesDTO> getDbSequenceInfo() {
        return dbSequenceInfo;
    }

    public void setDbSequenceInfo(List<DbUtilitiesSequencesDTO> dbSequenceInfo) {
        this.dbSequenceInfo = dbSequenceInfo;
    }

    public List<DbUtilitiesIdentitiesDTO> getDbIdentityInfo() {
        return dbIdentityInfo;
    }

    public void setDbIdentityInfo(List<DbUtilitiesIdentitiesDTO> dbIdentityInfo) {
        this.dbIdentityInfo = dbIdentityInfo;
    }

    public List<DbUtilitiesIndexesDTO> getDbIndexInfo() {
        return dbIndexInfo;
    }

    public void setDbIndexInfo(List<DbUtilitiesIndexesDTO> dbIndexInfo) {
        this.dbIndexInfo = dbIndexInfo;
    }

    public List<DbUtilitiesViewsDTO> getDbViewInfo() {
        return dbViewInfo;
    }

    public void setDbViewInfo(List<DbUtilitiesViewsDTO> dbViewInfo) {
        this.dbViewInfo = dbViewInfo;
    }

    public List<DbUtilitiesConstraintsDTO> getDbConstraintInfo() {
        return dbConstraintInfo;
    }

    public void setDbConstraintInfo(List<DbUtilitiesConstraintsDTO> dbConstraintInfo) {
        this.dbConstraintInfo = dbConstraintInfo;
    }    
}
