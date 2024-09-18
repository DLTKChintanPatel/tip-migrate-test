package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class NcGenericPop5 extends DomainBase {
    private long ncGenericPop5Pk;
    private String activity;
    private String businessUnit;
    private String dateCode;
    private String faultCorrected;
    private long lineNumber;
    private String mfgName;
    private String mfgPartNumber;
    private String mtlIssueInd;
    private String mtlReqFlag;
    private String ncLetter;
    private long ncLetterOrd;
    private long ncsn;
    private long qtyRequired;
    private String referenceDesig;
    private String temperature;
    private String testType;
}
