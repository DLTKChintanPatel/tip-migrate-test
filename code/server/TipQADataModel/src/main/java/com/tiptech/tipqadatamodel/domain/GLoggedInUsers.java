// LINT_TAG E5521697361FCE926458A3962EB0570333D58D2C47BAEB01EE87832341D010F7
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class GLoggedInUsers extends DomainBase {
    private long gLoggedInUsersPk;
    private String loginid;
    private String businessUnit;
    private String machine;
    private Date connectTime;
    private Date lastActive;
}
