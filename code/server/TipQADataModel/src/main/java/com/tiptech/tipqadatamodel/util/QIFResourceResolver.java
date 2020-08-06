// LINT_TAG 815380C685A685D16D4B10857DD8F8DC695F9940ABE260544C5C6010BED4A649
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.QIFResourceInput;
import org.w3c.dom.ls.LSInput;
import org.w3c.dom.ls.LSResourceResolver;
import java.io.InputStream;

public abstract class QIFResourceResolver implements LSResourceResolver {

    public LSInput resolverResource(String type, String namespaceURI, String publicId, String systemId, String baseURI) {
        InputStream resourceAsStream = this.getClass().getClassLoader()
                .getResourceAsStream(systemId);
        return new QIFResourceInput(publicId, systemId, resourceAsStream);
    }
}
