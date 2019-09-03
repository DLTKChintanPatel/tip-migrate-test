// LINT_TAG 56D23A8068E1B78DE4C864A7D9F9159BF726806480088AE9C474665CCFEFE978
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.Date;

@Getter
@Setter
public class TCMInventoryStatus extends DomainBase implements Serializable {
    private long pk;
    private String title;
    private String status;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private String preventCheckIn;
    private String preventCheckOut;
    private String preReleaseState;
    private String defaultForNew;
    private String inActive;
    private String active;
    private  String dfltOpnCntnrTransVal;
    private String alwTransAllocLabWorkOnly;
}
