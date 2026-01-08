const { z } = require("zod");

const StudentCreateSchema = z.object({
    body: z.object({
        name: z.string().min(2, "Name is required"),

        email: z.string().email("Invalid email address"),

        systemAccess: z.boolean().nullable().optional(),

        phone: z.string().nullable().optional(),

        gender: z.enum(["male", "female", "other"]).nullable().optional(),

        dob: z.string().date({ message: "Invalid date of birth" }),

        class: z.string().nullable().optional(),

        section: z.string().nullable().optional(),
        roll: z.number().int().nullable().optional(),

        fatherName: z.string().nullable().optional(),
        fatherPhone: z.string().nullable().optional(),

        motherName: z.string().nullable().optional(),
        motherPhone: z.string().nullable().optional(),

        guardianName: z.string().nullable().optional(),
        guardianPhone: z.string().nullable().optional(),

        relationOfGuardian: z.string().nullable().optional(),

        currentAddress: z.string().nullable().optional(),
        permanentAddress: z.string().nullable().optional(),

        admissionDate: z.string().datetime().nullable().optional(),

        reporterName: z.string().nullable().optional(),
    })
});

const StudentChangeStatusSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().min(2, "Invalid user id"),
    }),
    body: z.object({
        reviewerId: z.number().int().min(2),
        status: z.boolean(),
    })
});

const StudentUpdateSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().min(2, "Invalid user id"),
    }),

    body: z.object({
        name: z.string().min(2, "Name is required"),
        email: z.string().email("Invalid email address"),
    })
});

const StudentFindAllSchema = z.object({
    query: z.object({
        name: z.string().nullable().optional(),
        className: z.string().nullable().optional(),
        section: z.string().nullable().optional(),
        roll: z.number().int().nullable().optional(),
    })
});

const StudentIdSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().min(2, "Invalid user id"),
    }),
});

module.exports = {
    StudentIdSchema, StudentCreateSchema, StudentChangeStatusSchema, StudentUpdateSchema, StudentFindAllSchema
};
