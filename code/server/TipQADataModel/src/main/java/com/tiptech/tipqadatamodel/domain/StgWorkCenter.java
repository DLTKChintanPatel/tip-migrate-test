// LINT_TAG 5A06123985054AA33A11330D28C5F91D2D1EC75D4906897C132758DDE8F96C74
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgWorkCenter extends StgMasterBase {
    private long workCenterId;
    private String workCenter;
    private String wcDesc;
}