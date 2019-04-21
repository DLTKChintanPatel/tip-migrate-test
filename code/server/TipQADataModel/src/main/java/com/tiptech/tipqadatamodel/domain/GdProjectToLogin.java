// LINT_TAG 5F258EB04E05D901DBFE443FB06E2B20E160BD5F2913299C513F5F1E0778ACC7

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GdProjectToLogin extends DomainBase{
    private long gdProjectToLoginPk;
    private String project;
    private String loginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String businessUnit;
    private String origBusinessUnit;
}
