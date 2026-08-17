figma.showUI(__html__, { width: 400, height: 600 })

figma.ui.onmessage = async (message) => {

    if (message.type === "display-filters") {

        const selection = figma.currentPage.selection;
        if (selection.length === 0) return;

        const node = selection[0];
        if (!node.fills) return;

        const imageFills = node.fills.filter(fill => fill.type === "IMAGE");
        if (imageFills.length === 0) return;

        const imagePaint = imageFills.at(-1);

        const filters = [
            { "exposure": imagePaint.filters.exposure },
            { "contrast": imagePaint.filters.contrast },
            { "saturation": imagePaint.filters.saturation },
            { "temperature": imagePaint.filters.temperature },
            { "tint": imagePaint.filters.tint },
            { "highlights": imagePaint.filters.highlights },
            { "shadows": imagePaint.filters.shadows }
        ];

        figma.ui.postMessage({ type: "display-filters", data: filters });

    }

}