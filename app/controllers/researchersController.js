//Nagy Imre, 2025-10-21, II/E

const ResearchersController = {
    index(req, res) {
        res.json({
            crud: 'read',
            name: 'Nagy Imre',
            success: true
        })
    },

    store(req, res) {
        res.json({
            crud: 'create',
            name: 'Nagy Imre',
            success: true
        })
    },

    update(req, res) {
        res.json({
            crud: 'update',
            name: 'Nagy Imre',
            success: true
        })
    },

    destroy(req, res) {
        res.json({
            crud: 'delete',
            name: 'Nagy Imre',
            success: true
        })
    }
};

export default ResearchersController;