package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.CaConclusionPopup;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentWitness;
import com.tiptech.tipqadatamodel.domain.NcCaPopup;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup2;
import com.tiptech.tipqadatamodel.domain.NcDeviceHistoryPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop5;
import com.tiptech.tipqadatamodel.domain.NcGenericPop10;
import com.tiptech.tipqadatamodel.domain.NcGenericPop13;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.NcClsPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import com.tiptech.tipqadatamodel.domain.NcGenericPop8;
import com.tiptech.tipqadatamodel.domain.NcPdPopup;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcConclusionPopup;
import com.tiptech.tipqadatamodel.domain.NcWorkCenterPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop7;

import java.util.List;

public class TipPopupRequestResponseDTO extends BaseDTO {
    private String moduleType;
    private long popupId;
    private boolean containsDefault;
    private List<NcCaPopup> ncCaPopupList;
    private List<NcDisPopup> ncDisPopupList;
    private List<NcMarineLocationPopup> ncMarineLocationPopupList;
    private List<NcPopup> ncPopupList;
    private List<NcConclusionPopup> ncConclusionPopupList;
    private List<NcGenericPop8> ncPredispPopup7List;
    private List<NcGenericPop6> ncGenericPop6List;
    private List<CaGenericPop2> caGenericPop2List;
    private List<NcClsPopup> ncConcProdPemitPopupList;
    private List<NcGenericPop5> ncGenericPop5List;
    private List<NcPdPopup> ncPdPopupList;
    private List<NcGenericPop10> ncGenericPop10List;
    private List<NcGenericPop1> ncGenericPopup1List;
    private List<CaConclusionPopup> caConclusionPopupList;
    private List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList;

    private List<NcClsPopup> ncClsPopup1List;
    private List<CaGenericPop1> caDiscrepancyPopup1List;
    private List<CaGenericPop1> caGenericPopup1List;
    private List<NcCustInterfacePopup> ncCustInterfacePopupList;
    private List<NcCustInterfacePopup2> ncCustInterfacePopup2List;
    private List<NcGenericPop13> ncGenericPop13List;
    private List<CaMarineLocationPopup> caMarineLocationPopupList;
    private List<NcWorkCenterPopup> ncWorkCenterPopupList;
    private List<NcGenericPop7> ncGenericPop7List;
    private List<AmMarineLocationPopup> amMarineLocationPopupList;
    private List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList;
    private List<CaEnvironmentPopup> caEnvironmentPopupList;
    private List<CaEnvironmentWitness> caEnvironmentWitnessList;
    private List<NcGenericPop1> ncGenericPop4List; /// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4

    public List<NcCaPopup> getNcCaPopupList() {
        return ncCaPopupList;
    }

    public void setNcCaPopupList(List<NcCaPopup> ncCaPopupList) {
        this.ncCaPopupList = ncCaPopupList;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getPopupId() {
        return popupId;
    }

    public void setPopupId(long popupId) {
        this.popupId = popupId;
    }

    public boolean isContainsDefault() {
        return containsDefault;
    }

    public void setContainsDefault(boolean containsDefault) {
        this.containsDefault = containsDefault;
    }

    public List<NcPopup> getNcPopupList() {
        return ncPopupList;
    }

    public void setNcPopupList(List<NcPopup> ncPopupList) {
        this.ncPopupList = ncPopupList;
    }

    public List<NcDisPopup> getNcDisPopupList() {
        return ncDisPopupList;
    }

    public void setNcDisPopupList(List<NcDisPopup> ncDisPopupList) {
        this.ncDisPopupList = ncDisPopupList;
    }

    public List<NcMarineLocationPopup> getNcMarineLocationPopupList() {
        return ncMarineLocationPopupList;
    }

    public void setNcMarineLocationPopupList(List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        this.ncMarineLocationPopupList = ncMarineLocationPopupList;
    }

    public List<NcConclusionPopup> getNcConclusionPopupList() {
        return ncConclusionPopupList;
    }

    public void setNcConclusionPopupList(List<NcConclusionPopup> ncConclusionPopupList) {
        this.ncConclusionPopupList = ncConclusionPopupList;
    }

    public List<NcGenericPop8> getNcPredispPopup7List() {
        return ncPredispPopup7List;
    }

    public void setNcPredispPopup7List(List<NcGenericPop8> ncPredispPopup7List) {
        this.ncPredispPopup7List = ncPredispPopup7List;
    }

    public List<NcPdPopup> getNcPdPopupList() {
        return ncPdPopupList;
    }

    public void setNcPdPopupList(List<NcPdPopup> ncPdPopupList) {
        this.ncPdPopupList = ncPdPopupList;
    }

    public List<CaGenericPop2> getCaGenericPop2List() {
        return caGenericPop2List;
    }

    public void setCaGenericPop2List(List<CaGenericPop2> caGenericPop2List) {
        this.caGenericPop2List = caGenericPop2List;
    }
    public List<NcGenericPop6> getNcGenericPop6List() {
        return ncGenericPop6List;
    }

    public void setNcGenericPop6List(List<NcGenericPop6> ncGenericPop6List) {
        this.ncGenericPop6List = ncGenericPop6List;
    }

    public List<NcClsPopup> getNcConcProdPemitPopupList() {
        return ncConcProdPemitPopupList;
    }

    public void setNcConcProdPemitPopupList(List<NcClsPopup> ncConcProdPemitPopupList) {
        this.ncConcProdPemitPopupList = ncConcProdPemitPopupList;
    }

    public List<NcGenericPop10> getNcGenericPop10List() {
        return ncGenericPop10List;
    }

    public void setNcGenericPop10List(List<NcGenericPop10> ncGenericPop10List) {
        this.ncGenericPop10List = ncGenericPop10List;
    }

    public List<NcGenericPop5> getNcGenericPop5List() {
        return ncGenericPop5List;
    }

    public void setNcGenericPop5List(List<NcGenericPop5> ncGenericPop5List) {
        this.ncGenericPop5List = ncGenericPop5List;
    }

    public List<NcGenericPop1> getNcGenericPopup1List() {
        return ncGenericPopup1List;
    }

    public void setNcGenericPopup1List(List<NcGenericPop1> ncGenericPopup1List) {
        this.ncGenericPopup1List = ncGenericPopup1List;
    }

    public List<CaConclusionPopup> getCaConclusionPopupList() {
        return  this.caConclusionPopupList;
    }

    public void setCaConclusionPopupList(List<CaConclusionPopup> caConclusionPopupList) {
        this.caConclusionPopupList = caConclusionPopupList;
    }
    public List<NcClsPopup> getNcClsPopup1List() {
        return ncClsPopup1List;
    }

    public void setNcClsPopup1List(List<NcClsPopup> ncClsPopup1List) {
        this.ncClsPopup1List = ncClsPopup1List;
    }

    public List<NcFailureLevelPopupDTO> getNcFailureLevelPopupDTOList() {
        return ncFailureLevelPopupDTOList;
    }

    public void setNcFailureLevelPopupDTOList(List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList) {
        this.ncFailureLevelPopupDTOList = ncFailureLevelPopupDTOList;
    }

    public List<CaGenericPop1> getCaGenericPop1List() {
        return caGenericPopup1List;
    }

    public void setCaGenericPop1List(List<CaGenericPop1> caGenericPopup1List) {
        this.caGenericPopup1List = caGenericPopup1List;
    }

    public List<NcCustInterfacePopup> getNcCustInterfacePopupList() {
        return ncCustInterfacePopupList;
    }

    public void setNcCustInterfacePopupList(List<NcCustInterfacePopup> ncCustInterfacePopupList) {
        this.ncCustInterfacePopupList = ncCustInterfacePopupList;
    }

    public List<NcCustInterfacePopup2> getNcCustInterfacePopup2List() {
        return ncCustInterfacePopup2List;
    }

    public void setNcCustInterfacePopup2List(List<NcCustInterfacePopup2> ncCustInterfacePopup2List) {
        this.ncCustInterfacePopup2List = ncCustInterfacePopup2List;
    }

    public List<NcGenericPop13> getNcGenericPop13List() {
        return ncGenericPop13List;
    }

    public void setNcGenericPop13List(List<NcGenericPop13> ncGenericPop13List) {
        this.ncGenericPop13List = ncGenericPop13List;
    }
    public List<CaMarineLocationPopup> getCaMarineLocationPopupList() {
        return caMarineLocationPopupList;
    }

    public void setCaMarineLocationPopupList(List<CaMarineLocationPopup> caMarineLocationPopupList) {
        this.caMarineLocationPopupList = caMarineLocationPopupList;
    }

    public List<CaGenericPop1> getCaGenericPopup1List() {
        return caGenericPopup1List;
    }

    public void setCaGenericPopup1List(List<CaGenericPop1> caGenericPopup1List) {
        this.caGenericPopup1List = caGenericPopup1List;
    }

    public List<CaGenericPop1> getCaDiscrepancyPopup1List() {
        return caDiscrepancyPopup1List;
    }

    public void setCaDiscrepancyPopup1List(List<CaGenericPop1> caDiscrepancyPopup1List) {
        this.caDiscrepancyPopup1List = caDiscrepancyPopup1List;
    }

    public List<NcWorkCenterPopup> getNcWorkCenterPopupList() {
        return ncWorkCenterPopupList;
    }

    public void setNcWorkCenterPopupList(List<NcWorkCenterPopup> ncWorkCenterPopupList) {
        this.ncWorkCenterPopupList = ncWorkCenterPopupList;
    }

    public List<NcGenericPop7> getNcGenericPop7List() {
        return ncGenericPop7List;
    }

    public void setNcGenericPop7List(List<NcGenericPop7> ncGenericPop7List) {
        this.ncGenericPop7List = ncGenericPop7List;
    }

    public List<AmMarineLocationPopup> getAmMarineLocationPopupList() {
        return amMarineLocationPopupList;
    }

    public void setAmMarineLocationPopupList(List<AmMarineLocationPopup> amMarineLocationPopupList) {
        this.amMarineLocationPopupList = amMarineLocationPopupList;
    }

    public List<NcDeviceHistoryPopup> getNcDeviceHistoryPopupList() {
        return ncDeviceHistoryPopupList;
    }

    public void setNcDeviceHistoryPopupList(List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList) {
        this.ncDeviceHistoryPopupList = ncDeviceHistoryPopupList;
    }

    public List<CaEnvironmentPopup> getCaEnvironmentPopupList() {
        return caEnvironmentPopupList;
    }

    public void setCaEnvironmentPopupList(List<CaEnvironmentPopup> caEnvironmentPopupList) {
        this.caEnvironmentPopupList = caEnvironmentPopupList;
    }

    public List<CaEnvironmentWitness> getCaEnvironmentWitnessList() {
        return caEnvironmentWitnessList;
    }

    public void setCaEnvironmentWitnessList(List<CaEnvironmentWitness> caEnvironmentWitnessList) {
        this.caEnvironmentWitnessList = caEnvironmentWitnessList;
    }

    public List<NcGenericPop1> getNcGenericPop4List() {
        return ncGenericPop4List;
    }

    public void setNcGenericPop4List(List<NcGenericPop1> ncGenericPop4List) {
        this.ncGenericPop4List = ncGenericPop4List;
    }
}
