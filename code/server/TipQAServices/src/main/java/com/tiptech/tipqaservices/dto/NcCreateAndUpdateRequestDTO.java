// LINT_TAG 9F4D1929F170E142E58581C09FE471691FF97A62124ECC42036A3EE501AABDB7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcCreateAndUpdateRequestDTO extends NcBaseDTO {

    private boolean isNcCreating;
    private boolean isNcUpdating;
    private boolean isNcTypeModified;
    private boolean isNcHoldOrRelUpdating;
    private boolean isNcDeleting;
    private boolean isPaCommentsUpdating;
    private boolean isSerialized;
    private boolean isLotControlled;
    private boolean createFromSi;
    private boolean createFromSFE;
    private boolean createFromDiscrepancy;
    private boolean createFromDisposition;
    private long parentNcsn;
    private String parentNcLetter;
    private long parentLineNumber;
    private String ncReferenceDoc;
    private String ncFailChain;
    private Long ncFailChainLvl;
    private Nonconform nonconformance;
    private NcHoldRel ncHoldRel;
    private boolean userAcceptedAllWarnings;
    private List<Ncline> ncLineList;
    private List<TraceableElementDTO> serialMaster;
    private List<NcCreateRequestDTO> serialCreate;
    private List<DefectDTO> defects;
    private String paDateCheckedStatus;
    private String paComments;
    private boolean fromInterface;
    private boolean hasFlowOverData;
    private List<NcCustomElementDataDTO> customElementsData;
    private String fromModuleName;
    private Ncline parentNcLineItem;
    private NclineD parentNcLineD;

    public boolean isFromInterface() {
        return fromInterface;
    }

    public void setFromInterface(boolean fromInterface) {
        this.fromInterface = fromInterface;
    }

    public String getNcReferenceDoc() {
        return ncReferenceDoc;
    }

    public void setNcReferenceDoc(String ncReferenceDoc) {
        this.ncReferenceDoc = ncReferenceDoc;
    }

    public String getNcFailChain() {
        return ncFailChain;
    }

    public void setNcFailChain(String ncFailChain) {
        this.ncFailChain = ncFailChain;
    }

    public Long getNcFailChainLvl() {
        return ncFailChainLvl;
    }

    public void setNcFailChainLvl(Long ncFailChainLvl) {
        this.ncFailChainLvl = ncFailChainLvl;
    }

    public boolean isIsNcCreating() {
        return isNcCreating;
    }

    public void setIsNcCreating(boolean isNcCreating) {
        this.isNcCreating = isNcCreating;
    }

    public boolean isIsNcUpdating() {
        return isNcUpdating;
    }

    public void setIsNcUpdating(boolean isNcUpdating) {
        this.isNcUpdating = isNcUpdating;
    }

    public boolean isIsNcTypeModified() {
        return isNcTypeModified;
    }

    public void setIsNcTypeModified(boolean isNcTypeModified) {
        this.isNcTypeModified = isNcTypeModified;
    }

    public boolean isIsNcHoldOrRelUpdating() {
        return isNcHoldOrRelUpdating;
    }

    public void setIsNcHoldOrRelUpdating(boolean isNcHoldOrRelUpdating) {
        this.isNcHoldOrRelUpdating = isNcHoldOrRelUpdating;
    }
    
    public boolean isIsNcDeleting() {
        return isNcDeleting;
    }

    public void setIsNcDeleting(boolean isNcDeleting) {
        this.isNcDeleting = isNcDeleting;
    }

    public boolean isIsPaCommentsUpdating() {
        return isPaCommentsUpdating;
    }

    public void setIsPaCommentsUpdating(boolean isPaCommentsUpdating) {
        this.isPaCommentsUpdating = isPaCommentsUpdating;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public boolean isIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(boolean isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public boolean isCreateFromSi() {
        return createFromSi;
    }

    public void setCreateFromSi(boolean createFromSi) {
        this.createFromSi = createFromSi;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public boolean isCreateFromDiscrepancy() {
        return createFromDiscrepancy;
    }

    public void setCreateFromDiscrepancy(boolean createFromDiscrepancy) {
        this.createFromDiscrepancy = createFromDiscrepancy;
    }

    public boolean isCreateFromDisposition() {
        return createFromDisposition;
    }

    public void setCreateFromDisposition(boolean createFromDisposition) {
        this.createFromDisposition = createFromDisposition;
    }

    public long getParentNcsn() {
        return parentNcsn;
    }

    public void setParentNcsn(long parentNcsn) {
        this.parentNcsn = parentNcsn;
    }

    public String getParentNcLetter() {
        return parentNcLetter;
    }

    public void setParentNcLetter(String parentNcLetter) {
        this.parentNcLetter = parentNcLetter;
    }

    public long getParentLineNumber() {
        return parentLineNumber;
    }

    public void setParentLineNumber(long parentLineNumber) {
        this.parentLineNumber = parentLineNumber;
    }
    
    public Nonconform getNonconformance() {
        return nonconformance;
    }

    public void setNonconformance(Nonconform nonconformance) {
        this.nonconformance = nonconformance;
    }

    public NcHoldRel getNcHoldRel() {
        return ncHoldRel;
    }

    public void setNcHoldRel(NcHoldRel ncHoldRel) {
        this.ncHoldRel = ncHoldRel;
    }
    
    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }

    public List<TraceableElementDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<TraceableElementDTO> serialMaster) {
        this.serialMaster = serialMaster;
    }

    public List<NcCreateRequestDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcCreateRequestDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }

    public List<DefectDTO> getDefects() {
        return defects;
    }

    public void setDefects(List<DefectDTO> defects) {
        this.defects = defects;
    }

    public String getPaComments() {
        return paComments;
    }

    public void setPaComments(String paComments) {
        this.paComments = paComments;
    }

    public String getPaDateCheckedStatus() {
        return paDateCheckedStatus;
    }

    public void setPaDateCheckedStatus(String paDateCheckedStatus) {
        this.paDateCheckedStatus = paDateCheckedStatus;
    }

    public boolean isCreateFromSFE() {
        return createFromSFE;
    }

    public void setCreateFromSFE(boolean createFromSFE) {
        this.createFromSFE = createFromSFE;
    }

    public boolean isHasFlowOverData() {
        return hasFlowOverData;
    }

    public void setHasFlowOverData(boolean hasFlowOverData) {
        this.hasFlowOverData = hasFlowOverData;
    }

    public List<NcCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<NcCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getFromModuleName() {
        return fromModuleName;
    }

    public void setFromModuleName(String fromModuleName) {
        this.fromModuleName = fromModuleName;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNonconformance() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNonconformance : " + getNonconformance();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public Ncline getParentNcLineItem() {
        return parentNcLineItem;
    }

    public void setParentNcLineItem(Ncline parentNcLineItem) {
        this.parentNcLineItem = parentNcLineItem;
    }

    public NclineD getParentNcLineD() {
        return parentNcLineD;
    }

    public void setParentNcLineD(NclineD parentNcLineD) {
        this.parentNcLineD = parentNcLineD;
    }

    @Override
    public String toString() {
        return "NcCreateAndUpdateRequestDTO{" + "isNcCreating=" + isNcCreating + ", isNcUpdating=" + isNcUpdating + ", isNcTypeModified=" + isNcTypeModified + ", isNcHoldOrRelUpdating=" + isNcHoldOrRelUpdating + ", isNcDeleting=" + isNcDeleting + ", isPaCommentsUpdating=" + isPaCommentsUpdating + ", isSerialized=" + isSerialized + ", isLotControlled=" + isLotControlled + ", createFromSi=" + createFromSi + ", createFromSFE=" + createFromSFE + ", createFromDiscrepancy=" + createFromDiscrepancy + ", createFromDisposition=" + createFromDisposition + ", parentNcsn=" + parentNcsn + ", parentNcLetter=" + parentNcLetter + ", parentLineNumber=" + parentLineNumber + ", nonconformance=" + nonconformance + ", ncHoldRel=" + ncHoldRel + ", userAcceptedAllWarnings=" + userAcceptedAllWarnings + ", ncLineList=" + ncLineList + ", serialMaster=" + serialMaster + ", serialCreate=" + serialCreate + ", defects=" + defects + ", paDateCheckedStatus=" + paDateCheckedStatus + ", paComments=" + paComments + '}';
    }

}
