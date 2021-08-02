package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqaservices.dto.GUiLayoutDTO;

import java.util.ArrayList;
import java.util.List;

public class DmTypeMigrationDTO {
    DmType dmType; // DM Type extension exists in Dm Type object
    List<DmTypeToAprovals> dmTypeToAprovalsList = new ArrayList<>();
    List<DmTypeToCatRel> dmTypeToCatRelList = new ArrayList<>();
    String dmTypeCommentText;
    private GUiCustomRecords gUiCustomRecords;
    private List<GUiRecordsToElements> gUiRecordsToElementsList;
    private List<GUiLayoutDTO> gUiLayoutList;

    public DmType getDmType() {
        return dmType;
    }

    public void setDmType(DmType dmType) {
        this.dmType = dmType;
    }

    public List<DmTypeToAprovals> getDmTypeToAprovalsList() {
        return dmTypeToAprovalsList;
    }

    public void setDmTypeToAprovalsList(List<DmTypeToAprovals> dmTypeToAprovalsList) {
        this.dmTypeToAprovalsList = dmTypeToAprovalsList;
    }

    public List<DmTypeToCatRel> getDmTypeToCatRelList() {
        return dmTypeToCatRelList;
    }

    public void setDmTypeToCatRelList(List<DmTypeToCatRel> dmTypeToCatRelList) {
        this.dmTypeToCatRelList = dmTypeToCatRelList;
    }

    public String getDmTypeCommentText() {
        return dmTypeCommentText;
    }

    public void setDmTypeCommentText(String dmTypeCommentText) {
        this.dmTypeCommentText = dmTypeCommentText;
    }

    public GUiCustomRecords getgUiCustomRecords() {
        return gUiCustomRecords;
    }

    public void setgUiCustomRecords(GUiCustomRecords gUiCustomRecords) {
        this.gUiCustomRecords = gUiCustomRecords;
    }

    public List<GUiRecordsToElements> getgUiRecordsToElementsList() {
        return gUiRecordsToElementsList;
    }

    public void setgUiRecordsToElementsList(List<GUiRecordsToElements> gUiRecordsToElementsList) {
        this.gUiRecordsToElementsList = gUiRecordsToElementsList;
    }

    public List<GUiLayoutDTO> getgUiLayoutList() {
        return gUiLayoutList;
    }

    public void setgUiLayoutList(List<GUiLayoutDTO> gUiLayoutList) {
        this.gUiLayoutList = gUiLayoutList;
    }
}
