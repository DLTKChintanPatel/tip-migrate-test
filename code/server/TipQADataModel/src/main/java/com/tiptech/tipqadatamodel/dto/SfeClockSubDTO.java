// LINT_TAG 7F3A43CAC02950C645F364782710B6F498D846D6AC692D479DEE95270D7EC9B3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;

public class SfeClockSubDTO extends SfeClock {

    private String firstname;
    private String lastname;

    public SfeClockSubDTO () {
    }

    public SfeClockSubDTO(Object[] element) {
        super(element);
        this.firstname = (String) element[16];
        this.lastname = (String) element[17];
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }
}
