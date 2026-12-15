export type ControllerErrorAbbrev
  = "ECMPL" // Not implemented
  | "ECINV" // Invalid controller state
  | "ECRUL" // Rule violation
  | "ECTIM" // Controller timeout
  | "ECMSG" // Invalid message

export type InstanceErrorAbbrev
  = "EIMPL" // Not implemented
  | "EIINV" // Invalid instance state
  | "EIRUL" // Rule violation
  | "EITIM" // Instance timeout
  | "EIMSG" // Invalid message
  | "EIIGN" // Message ignored (in HDC1, no listeners were attached for that message)

export type MsgIgnoredReason
  = "NLSTN" // No listener was attached to that message kind