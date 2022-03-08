// LINT_TAG BDF717424AC351F54539FAD8228E55F59D16FC47AD8EDB56844256CD3769E27E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.Map;
import java.util.Set;

/**
 *
 * @author Paul
 */
public class DashboardCountRequestDTO extends RequestDTO {

    private String loginid;
    private boolean viewSupervised;
    private String businessUnit;
    private Map<String, Set<String>> supplierSiteCodeMap;

    public DashboardCountRequestDTO() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public boolean isViewSupervised() {
        return viewSupervised;
    }

    public void setViewSupervised(boolean viewSupervised) {
        this.viewSupervised = viewSupervised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(loginid)) {
            message = addMessage(message, "\nUser Id : ");
            message.append(loginid);
        }
        return message;
    }

}
