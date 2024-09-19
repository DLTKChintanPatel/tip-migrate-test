package com.tiptech.tipqadatamodel.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class NcConclusionPopupReportDTO {
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private String whoModified;
    private String dateModified;
    private long revision;
    private String methodCode;
    private String resultCode;
    private String conclusionCode;
    private String remedialActionCode;
    private String commentsText;
}