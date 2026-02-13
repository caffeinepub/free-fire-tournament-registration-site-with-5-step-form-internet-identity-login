import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type TeamRegistration = {
    teamName : Text;
    playerUIDs : [Text];
    whatsappNumber : Text;
    gmailId : Text;
    paymentMethod : Text;
    paymentScreenshot : Storage.ExternalBlob;
  };

  public type UserProfile = {
    name : Text;
  };

  let registrations = Map.empty<Principal, TeamRegistration>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitTeamRegistration(
    teamName : Text,
    playerUIDs : [Text],
    whatsappNumber : Text,
    gmailId : Text,
    paymentMethod : Text,
    paymentScreenshot : Storage.ExternalBlob,
  ) : async () {
    if (playerUIDs.size() != 4) {
      Runtime.trap("Exactly 4 player UIDs required");
    };
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can submit team registrations");
    };

    let registration : TeamRegistration = {
      teamName;
      playerUIDs;
      whatsappNumber;
      gmailId;
      paymentMethod;
      paymentScreenshot;
    };

    registrations.add(caller, registration);
  };

  public query ({ caller }) func getAllRegistrations() : async [TeamRegistration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    registrations.values().toArray();
  };

  public query ({ caller }) func getTeamRegistration(user : Principal) : async ?TeamRegistration {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own registration or must be admin");
    };
    registrations.get(user);
  };

  public query ({ caller }) func getCallerTeamRegistration() : async ?TeamRegistration {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view registrations");
    };
    registrations.get(caller);
  };

  /// **Admin Authentication Flow (`backend-admin-auth`):** This method authenticates admin users by comparing the provided token with a static admin token. If the tokens match, it initializes the admin privileges for the caller using the access control state.
  public shared ({ caller }) func authenticateAdmin(userProvidedToken : Text) : async () {
    let staticAdminToken = "007900";
    AccessControl.initialize(accessControlState, caller, staticAdminToken, userProvidedToken);
  };

  // Returns all TeamRegistrations only if the security code matches "000079" without admin check.
  public query ({ caller }) func getAllRegistrationsWithSecurityCode(securityCode : Text) : async [TeamRegistration] {
    if (securityCode != "000079") {
      Runtime.trap("Unauthorized: Invalid security code");
    };
    registrations.values().toArray();
  };
};
