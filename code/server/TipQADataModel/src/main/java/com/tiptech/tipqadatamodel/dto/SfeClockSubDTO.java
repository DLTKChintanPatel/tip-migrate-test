// LINT_TAG C6205C52E3E16F73BA0B50DAC9F89A51D5713295088252DFDFC7E2D1B2E688C3
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;

public class SfeClockSubDTO extends SfeClock {

    private String firstname;
    private String lastname;
    private String fullName; //NOPMD
    private String stepOrderDesc;

    public SfeClockSubDTO () {
    }

    public SfeClockSubDTO(Object[] element) {
        super(element);
        this.firstname = (String) element[17];
        this.lastname = (String) element[18];
        this.stepOrderDesc = (String) element[19];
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

    public String getFullName() {
        return lastname == null ? (firstname != null ? firstname : "") : (firstname != null ? firstname + " " + lastname : lastname);
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    @Override
    public String toString() {
        return "SfeClockSubDTO{" +
                "firstname='" + firstname + '\'' +
                ", lastname='" + lastname + '\'' +
                ", fullName='" + fullName + '\'' +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                '}';
    }
}
