import Runtime "mo:core/Runtime";
import Types "../types/marketplace";
import List "mo:core/List";
import Map "mo:core/Map";

module {
  public type State = {
    projects : List.List<Types.Project>;
    orders : List.List<Types.Order>;
    sessions : List.List<Types.Session>;
    userProfiles : Map.Map<Types.UserId, Types.UserProfile>;
    nextOrderId : Nat;
    nextSessionId : Nat;
  };

  public func getProjects(
    state : State,
    filters : Types.ProjectFilters,
  ) : [Types.Project] {
    Runtime.trap("not implemented");
  };

  public func getProjectById(
    state : State,
    id : Types.ProjectId,
  ) : ?Types.Project {
    Runtime.trap("not implemented");
  };

  public func getFeaturedProjects(state : State) : [Types.Project] {
    Runtime.trap("not implemented");
  };

  public func getCategories() : [Text] {
    Runtime.trap("not implemented");
  };

  public func getUserOrders(
    state : State,
    userId : Types.UserId,
  ) : [Types.Order] {
    Runtime.trap("not implemented");
  };

  public func getUserSessions(
    state : State,
    userId : Types.UserId,
  ) : [Types.Session] {
    Runtime.trap("not implemented");
  };

  public func getAllOrders(state : State) : [Types.Order] {
    Runtime.trap("not implemented");
  };

  public func getAllSessions(state : State) : [Types.Session] {
    Runtime.trap("not implemented");
  };

  public func updateSessionLink(
    state : State,
    sessionId : Types.SessionId,
    link : Text,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func createOrder(
    state : State,
    caller : Types.UserId,
    projectId : Types.ProjectId,
    paymentMethod : Text,
  ) : Types.Order {
    Runtime.trap("not implemented");
  };

  public func bookSession(
    state : State,
    caller : Types.UserId,
    projectId : Types.ProjectId,
  ) : Types.Session {
    Runtime.trap("not implemented");
  };
};
