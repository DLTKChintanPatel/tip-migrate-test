// LINT_TAG 1EFE8247C4F1AFFCCB8EC36F9590F0B563A0AADF3A8652BECA7B51A405A46219
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class SAPAgentServiceName {
    @JsonProperty("commodity")
    public String commodity = "etcomcodeSet";

    @JsonProperty("itemMaster")
    public String itemMaster = "etitemmasterSet";

    @JsonProperty("customer")
    public String customer = "etcustomermasterSet";

    @JsonProperty("vendor")
    public String vendor = "etvendormasterSet";

    @JsonProperty("POLine")
    public String POLine = "etpoitemmasterSet";

    @JsonProperty("receiver")
    public String receiver = "etreceiverheaderSet";

    @JsonProperty("inventory")
    public String inventory = "etbatchinventorySet";

    @JsonProperty("bom")
    public String bom = "etbomheaderSet";

    @JsonProperty("project")
    public String project = "etprojectorderSet";

    @JsonProperty("repairOrder")
    public String repairOrder = "etrepairorderSet";

    @JsonProperty("workCenter")
    public String workCenter = "etworkcenterSet";

    @JsonProperty("routing")
    public String routing = "etrouteheaderSet";

    @JsonProperty("workOrder")
    public String workOrder = "etwoheaderSet";

    @JsonProperty("personnel")
    public String personnel = "eHRSet";

    @JsonProperty("personnelECC6")
    public String personnelECC6 = "ethrSet";

    @JsonProperty("receiverOut")
    public String receiverOut = "etreceivercreateSet";

    @JsonProperty("operationOut")
    public String operationOut = "etoperationconfirmationSet";

    @JsonProperty("materialTransaction")
    public String materialTransaction = "etmaterialtransactSet";

    @JsonProperty("vendorApproval")
    public String vendorApproval = "etaslSet";
}
