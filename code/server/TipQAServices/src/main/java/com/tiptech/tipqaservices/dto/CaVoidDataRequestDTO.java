// LINT_TAG 92EFE723BE113B2162A0231A2C7B50983FDEE199165AC6A064939949BC8D8381
package com.tiptech.tipqaservices.dto;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author Paul
 */
public class CaVoidDataRequestDTO {

    private String canumber;
    private String caPn;
    private List<String> caStatus;
    private String caCommodity;
    private String caWhoResp;
    private String caRecNum;
    private String caPo;
    private String caLn;
    private String caSupplier;
    private String caSupPn;
    private String workOrder;
    private String modLinkFrom;
    private Long modLinkSn;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public CaVoidDataRequestDTO() {
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public List<String> getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(List<String> caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public String getCaRecNum() {
        return caRecNum;
    }

    public void setCaRecNum(String caRecNum) {
        this.caRecNum = caRecNum;
    }

    public String getCaPo() {
        return caPo;
    }

    public void setCaPo(String caPo) {
        this.caPo = caPo;
    }

    public String getCaLn() {
        return caLn;
    }

    public void setCaLn(String caLn) {
        this.caLn = caLn;
    }

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public String getCaSupPn() {
        return caSupPn;
    }

    public void setCaSupPn(String caSupPn) {
        this.caSupPn = caSupPn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }
}
