import Runtime "mo:core/Runtime";
import Types "../types/marketplace";
import MarketplaceLib "../lib/marketplace";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  projects : List.List<Types.Project>,
  orders : List.List<Types.Order>,
  sessions : List.List<Types.Session>,
  userProfiles : Map.Map<Types.UserId, Types.UserProfile>,
  nextOrderId : Nat,
  nextSessionId : Nat,
) {

  func state() : MarketplaceLib.State = {
    projects;
    orders;
    sessions;
    userProfiles;
    nextOrderId;
    nextSessionId;
  };

  public query func getProjects(filters : Types.ProjectFilters) : async [Types.Project] {
    Runtime.trap("not implemented");
  };

  public query func getProjectById(id : Types.ProjectId) : async ?Types.Project {
    Runtime.trap("not implemented");
  };

  public query func getFeaturedProjects() : async [Types.Project] {
    Runtime.trap("not implemented");
  };

  public query func getCategories() : async [Text] {
    Runtime.trap("not implemented");
  };

  public query func getUserOrders(userId : Types.UserId) : async [Types.Order] {
    Runtime.trap("not implemented");
  };

  public query func getUserSessions(userId : Types.UserId) : async [Types.Session] {
    Runtime.trap("not implemented");
  };

  public query func getAllOrders() : async [Types.Order] {
    Runtime.trap("not implemented");
  };

  public query func getAllSessions() : async [Types.Session] {
    Runtime.trap("not implemented");
  };

  public func updateSessionLink(sessionId : Types.SessionId, link : Text) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func createOrder(projectId : Types.ProjectId, paymentMethod : Text) : async Types.Order {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func bookSession(projectId : Types.ProjectId) : async Types.Session {
    Runtime.trap("not implemented");
  };
};
