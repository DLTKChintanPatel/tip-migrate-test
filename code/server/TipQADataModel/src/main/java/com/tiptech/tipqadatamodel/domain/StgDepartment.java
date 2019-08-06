// LINT_TAG F81F4A3AC0CC9EB67BB29E5954DC832108B63DE9586CFBDA3231C105A7B62BEE
package com.tiptech.tipqadatamodel.domain;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgDepartment extends StgMasterBase {
    private long departmentId;
    private String deptCode;
    private String deptNumber;
    private String deptName;
}
