//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.StandardRemarkDAO;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "StandardRemarkService" )
@Scope( "singleton" )
public class StandardRemarkService {

    @Autowired
    StandardRemarkDAO standardRemarkDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    public StandardRemarkResponseDTO getStandardRemarks ( StandardRemarkRequestDTO request ) throws Exception {
        if ( isNull( request ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( request, StandardRemarkRequestDTO.class ) );
        }
        StandardRemarkResponseDTO response = new StandardRemarkResponseDTO();
        List<StandardRemarkDTO> remarks = null;
        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        if ( StringUtils.isEmpty( request.getShortDesc() ) ) {
            remarks = standardRemarkDAO.getStandardRemarks( businessUnits, request.getModule() );
        } else {
            List<GStandardText> tlist = standardRemarkDAO.getStandardText( businessUnits, request.getShortDesc(), request.getModule() );
            remarks = new ArrayList<>();
            for ( GStandardText item : tlist ) {
                StandardRemarkDTO dto = new StandardRemarkDTO();
                dto.setBusinessUnit( item.getBusinessUnit() );
                dto.setStandardTextMtsn( item.getStandardTextMtsn() );
                dto.setShortDesc( item.getShortDesc() );
                dto.setAttachmentGrp( item.getAttachmentGrp() );
                dto.setAttachmentGrpTemplate(item.getAttachmentGrpTemplate());
                remarks.add( dto );
            }
        }
        response.setStandardRemarks( remarks );
        if ( remarks == null ) {
            response.setMessage( "Improperly formed request" );
        }
        return response;
    }
}
