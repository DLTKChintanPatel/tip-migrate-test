package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import java.io.Serializable;
import java.util.List;

/**
 * Holds the stable parameters from a full RI query builder run so that
 * subsequent grid filter/sort/page requests can skip the query builder
 * and go straight to pagination against the cached query options.
 */
public class RiQueryCacheDTO implements Serializable {

    private QueryOptionsDTO qOptions;
    private List<String> buList;
    private String dfltKeyRelVal;
    private String substPartRev;
    private String restrictCustomer;
    private String rStatus;
    private String loginId;
    private String skippable;
    private Boolean showTrace;

    public QueryOptionsDTO getQOptions() { return qOptions; }
    public void setQOptions(QueryOptionsDTO qOptions) { this.qOptions = qOptions; }

    public List<String> getBuList() { return buList; }
    public void setBuList(List<String> buList) { this.buList = buList; }

    public String getDfltKeyRelVal() { return dfltKeyRelVal; }
    public void setDfltKeyRelVal(String dfltKeyRelVal) { this.dfltKeyRelVal = dfltKeyRelVal; }

    public String getSubstPartRev() { return substPartRev; }
    public void setSubstPartRev(String substPartRev) { this.substPartRev = substPartRev; }

    public String getRestrictCustomer() { return restrictCustomer; }
    public void setRestrictCustomer(String restrictCustomer) { this.restrictCustomer = restrictCustomer; }

    public String getRStatus() { return rStatus; }
    public void setRStatus(String rStatus) { this.rStatus = rStatus; }

    public String getLoginId() { return loginId; }
    public void setLoginId(String loginId) { this.loginId = loginId; }

    public String getSkippable() { return skippable; }
    public void setSkippable(String skippable) { this.skippable = skippable; }

    public Boolean getShowTrace() { return showTrace; }
    public void setShowTrace(Boolean showTrace) { this.showTrace = showTrace; }
}
