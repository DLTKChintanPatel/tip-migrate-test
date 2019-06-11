// LINT_TAG 5F48152BC0CA97124A0ADC41066AF356329CE9917C0E8CEE2E07662D9FAAC410
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class UpdateAgentStatusViewRequestDTO extends BaseRequestDTO{
    private long agentStatusPk;
    private String interfaceOptions;
    private String agentOptions;
    private boolean updateSchedule;
    private boolean updateOptions;
    private boolean updateVendorOptions;
    private String oraVendorSupplierOnly;
    private String oraPurchaseSupplierOnly;
    private String oraDeleteSupplier;
    private String currentBusinessUnit;

    public long getAgentStatusPk() {
        return agentStatusPk;
    }

    public void setAgentStatusPk(long agentStatusPk) {
        this.agentStatusPk = agentStatusPk;
    }

    public String getInterfaceOptions() {
        return interfaceOptions;
    }

    public void setInterfaceOptions(String interfaceOptions) {
        this.interfaceOptions = interfaceOptions;
    }

    public String getAgentOptions() {
        return agentOptions;
    }

    public void setAgentOptions(String agentOptions) {
        this.agentOptions = agentOptions;
    }

    public boolean isUpdateSchedule() {
        return updateSchedule;
    }

    public void setUpdateSchedule(boolean updateSchedule) {
        this.updateSchedule = updateSchedule;
    }

    public boolean isUpdateOptions() {
        return updateOptions;
    }

    public void setUpdateOptions(boolean updateOptions) {
        this.updateOptions = updateOptions;
    }

    public boolean isUpdateVendorOptions() {
        return updateVendorOptions;
    }

    public void setUpdateVendorOptions(boolean updateVendorOptions) {
        this.updateVendorOptions = updateVendorOptions;
    }

    public String getOraVendorSupplierOnly() {
        return oraVendorSupplierOnly;
    }

    public void setOraVendorSupplierOnly(String oraVendorSupplierOnly) {
        this.oraVendorSupplierOnly = oraVendorSupplierOnly;
    }

    public String getOraPurchaseSupplierOnly() {
        return oraPurchaseSupplierOnly;
    }

    public void setOraPurchaseSupplierOnly(String oraPurchaseSupplierOnly) {
        this.oraPurchaseSupplierOnly = oraPurchaseSupplierOnly;
    }

    public String getOraDeleteSupplier() {
        return oraDeleteSupplier;
    }

    public void setOraDeleteSupplier(String oraDeleteSupplier) {
        this.oraDeleteSupplier = oraDeleteSupplier;
    }

    public String getCurrentBusinessUnit() {
        return currentBusinessUnit;
    }

    public void setCurrentBusinessUnit(String currentBusinessUnit) {
        this.currentBusinessUnit = currentBusinessUnit;
    }
}
