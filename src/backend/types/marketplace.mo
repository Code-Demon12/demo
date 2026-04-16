import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type ProjectId = Common.ProjectId;
  public type OrderId = Common.OrderId;
  public type SessionId = Common.SessionId;

  public type ProjectCategory = {
    #ecommerce;
    #aiml;
    #college;
    #business;
    #other;
  };

  public type Project = {
    id : ProjectId;
    title : Text;
    description : Text;
    price : Nat;
    category : ProjectCategory;
    techStack : [Text];
    features : [Text];
    isPremium : Bool;
    rating : Float;
    downloadCount : Nat;
  };

  public type OrderStatus = {
    #pending;
    #completed;
    #refunded;
  };

  public type Order = {
    id : OrderId;
    userId : UserId;
    projectId : ProjectId;
    status : OrderStatus;
    paymentMethod : Text;
    amount : Nat;
    createdAt : Timestamp;
  };

  public type SessionStatus = {
    #pending;
    #scheduled;
    #completed;
  };

  public type Session = {
    id : SessionId;
    userId : UserId;
    projectId : ProjectId;
    status : SessionStatus;
    meetingLink : ?Text;
    scheduledAt : ?Timestamp;
  };

  public type UserProfile = {
    id : UserId;
    principal : UserId;
    email : Text;
    name : Text;
    purchasedProjects : [ProjectId];
  };

  public type ProjectFilters = {
    category : ?ProjectCategory;
    maxPrice : ?Nat;
    minPrice : ?Nat;
    techStack : ?Text;
  };
};
