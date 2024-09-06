package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

@NoArgsConstructor
@Getter
@Setter
public class NcConclusionPopup extends DomainBase {
    private long ncConclusionPopupPk;
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private Long lineNumber;
    private Long ncLetterOrd;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private Long commentsMtsn;
    private Long attachmentGrp;
    private long revision;
    private String methodCode;
    private String resultCode;
    private String conclusionCode;
    private String remedialActionCode;

    //non-DB field
    private String commentsText;
}