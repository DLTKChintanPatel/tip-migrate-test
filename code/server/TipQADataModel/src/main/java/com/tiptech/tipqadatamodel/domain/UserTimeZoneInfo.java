// LINT_TAG C945EBD8F534980BB1B617FA34BD1E764C020807E2C9BADEB2EE3338689A7BAA
package com.tiptech.tipqadatamodel.domain;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Component;

@Component(value = "TimeZoneInfo")
@Scope(value = "session", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class UserTimeZoneInfo implements java.io.Serializable {

    private static final long serialVersionUID = 1L;
    private String timeZone;
    private String timeZoneOffset;

    public String getTimeZone() {
        return timeZone;
    }

    public void setTimeZone(String timeZone) {
        this.timeZone = timeZone;
    }

    public String getTimeZoneOffset() {
        return timeZoneOffset;
    }

    public void setTimeZoneOffset(String timeZoneOffset) {
        this.timeZoneOffset = timeZoneOffset;
    }
}
