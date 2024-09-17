package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class NcConclusionPopup extends DomainBase {
    private long ncConclusionPopupPk;
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private long lineNumber;
    private long ncLetterOrd;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long commentsMtsn;
    private long attachmentGrp;
    private long revision;
    private String methodCode;
    private String resultCode;
    private String conclusionCode;
    private String remedialActionCode;

    //non-DB field
    private String commentsText;
    private String isCommentsRevised;
}